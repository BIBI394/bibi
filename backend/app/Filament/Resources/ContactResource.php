<?php

namespace App\Filament\Resources;

use App\Filament\Resources\ContactResource\Pages;
use App\Models\Contact;
use Filament\Forms\Form;
use Filament\Infolists\Components\Section;
use Filament\Infolists\Components\TextEntry;
use Filament\Infolists\Infolist;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;

class ContactResource extends Resource
{
    protected static ?string $model = Contact::class;
    protected static ?string $navigationIcon = 'heroicon-o-envelope';
    protected static ?string $navigationLabel = 'Messages';
    protected static ?string $modelLabel = 'Message';
    protected static ?string $pluralModelLabel = 'Messages';
    protected static ?int $navigationSort = 1;

    // Badge avec le nombre de messages non lus
    public static function getNavigationBadge(): ?string
    {
        return static::getModel()::where('status', 'new')->count() ?: null;
    }

    public static function getNavigationBadgeColor(): ?string
    {
        return 'warning';
    }

    public static function form(Form $form): Form
    {
        return $form->schema([]);
    }

    public static function infolist(Infolist $infolist): Infolist
    {
        return $infolist->schema([
            Section::make('Informations du contact')
                ->columns(2)
                ->schema([
                    TextEntry::make('name')->label('Nom'),
                    TextEntry::make('email')->label('Email')->copyable(),
                    TextEntry::make('subject')->label('Sujet')->columnSpanFull(),
                    TextEntry::make('message')->label('Message')->columnSpanFull(),
                    TextEntry::make('status')->label('Statut')->badge()
                        ->color(fn (string $state): string => match ($state) {
                            'new'     => 'warning',
                            'read'    => 'info',
                            'replied' => 'success',
                        }),
                    TextEntry::make('created_at')->label('Reçu le')->dateTime('d/m/Y à H:i'),
                ]),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->defaultSort('created_at', 'desc')
            ->columns([
                Tables\Columns\TextColumn::make('name')
                    ->label('Nom')
                    ->searchable()
                    ->sortable(),
                Tables\Columns\TextColumn::make('email')
                    ->label('Email')
                    ->searchable(),
                Tables\Columns\TextColumn::make('subject')
                    ->label('Sujet')
                    ->limit(40)
                    ->searchable(),
                Tables\Columns\BadgeColumn::make('status')
                    ->label('Statut')
                    ->colors([
                        'warning' => 'new',
                        'info'    => 'read',
                        'success' => 'replied',
                    ])
                    ->formatStateUsing(fn (string $state): string => match ($state) {
                        'new'     => 'Nouveau',
                        'read'    => 'Lu',
                        'replied' => 'Répondu',
                        default   => $state,
                    }),
                Tables\Columns\TextColumn::make('created_at')
                    ->label('Reçu le')
                    ->dateTime('d/m/Y H:i')
                    ->sortable(),
            ])
            ->filters([
                Tables\Filters\SelectFilter::make('status')
                    ->label('Statut')
                    ->options([
                        'new'     => 'Nouveau',
                        'read'    => 'Lu',
                        'replied' => 'Répondu',
                    ]),
            ])
            ->actions([
                Tables\Actions\ViewAction::make()
                    ->after(function (Contact $record) {
                        if ($record->status === 'new') {
                            $record->update(['status' => 'read']);
                        }
                    }),
                Tables\Actions\Action::make('mark_replied')
                    ->label('Marquer répondu')
                    ->icon('heroicon-o-check-circle')
                    ->color('success')
                    ->action(fn (Contact $record) => $record->update(['status' => 'replied']))
                    ->visible(fn (Contact $record) => $record->status !== 'replied'),
                Tables\Actions\DeleteAction::make(),
            ])
            ->bulkActions([
                Tables\Actions\BulkActionGroup::make([
                    Tables\Actions\DeleteBulkAction::make(),
                ]),
            ]);
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListContacts::route('/'),
            'view'  => Pages\ViewContact::route('/{record}'),
        ];
    }
}
