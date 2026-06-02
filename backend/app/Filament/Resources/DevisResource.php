<?php

namespace App\Filament\Resources;

use App\Filament\Resources\DevisResource\Pages;
use App\Models\Devis;
use Filament\Forms\Form;
use Filament\Infolists\Components\Section;
use Filament\Infolists\Components\TextEntry;
use Filament\Infolists\Infolist;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;

class DevisResource extends Resource
{
    protected static ?string $model = Devis::class;
    protected static ?string $navigationIcon = 'heroicon-o-document-text';
    protected static ?string $navigationLabel = 'Demandes de devis';
    protected static ?string $modelLabel = 'Devis';
    protected static ?string $pluralModelLabel = 'Demandes de devis';
    protected static ?int $navigationSort = 2;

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
            Section::make('Informations du client')
                ->columns(2)
                ->schema([
                    TextEntry::make('name')->label('Nom'),
                    TextEntry::make('email')->label('Email')->copyable(),
                    TextEntry::make('phone')->label('Téléphone')->default('—'),
                    TextEntry::make('company')->label('Entreprise')->default('—'),
                ]),
            Section::make('Détails du projet')
                ->columns(2)
                ->schema([
                    TextEntry::make('service')->label('Service'),
                    TextEntry::make('budget')->label('Budget')->default('Non précisé'),
                    TextEntry::make('description')->label('Description')->columnSpanFull(),
                    TextEntry::make('status')->label('Statut')->badge()
                        ->color(fn (string $state): string => match ($state) {
                            'new'        => 'warning',
                            'processing' => 'info',
                            'sent'       => 'success',
                            'closed'     => 'gray',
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
                Tables\Columns\TextColumn::make('service')
                    ->label('Service')
                    ->searchable(),
                Tables\Columns\TextColumn::make('budget')
                    ->label('Budget')
                    ->default('—'),
                Tables\Columns\BadgeColumn::make('status')
                    ->label('Statut')
                    ->colors([
                        'warning' => 'new',
                        'info'    => 'processing',
                        'success' => 'sent',
                        'gray'    => 'closed',
                    ])
                    ->formatStateUsing(fn (string $state): string => match ($state) {
                        'new'        => 'Nouveau',
                        'processing' => 'En cours',
                        'sent'       => 'Devis envoyé',
                        'closed'     => 'Clôturé',
                        default      => $state,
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
                        'new'        => 'Nouveau',
                        'processing' => 'En cours',
                        'sent'       => 'Devis envoyé',
                        'closed'     => 'Clôturé',
                    ]),
                Tables\Filters\SelectFilter::make('service')
                    ->label('Service')
                    ->options([
                        'design-graphique' => 'Design Graphique',
                        'web-design'       => 'Web Design & Dev',
                        'marketing'        => 'Marketing Digital',
                        'print'            => 'Imprimerie & Print',
                        'multimedia'       => 'Multimédia & Vidéo',
                        'mobile'           => 'Application Mobile',
                    ]),
            ])
            ->actions([
                Tables\Actions\ViewAction::make()
                    ->after(function (Devis $record) {
                        if ($record->status === 'new') {
                            $record->update(['status' => 'processing']);
                        }
                    }),
                Tables\Actions\Action::make('mark_sent')
                    ->label('Devis envoyé')
                    ->icon('heroicon-o-paper-airplane')
                    ->color('success')
                    ->action(fn (Devis $record) => $record->update(['status' => 'sent']))
                    ->visible(fn (Devis $record) => !in_array($record->status, ['sent', 'closed'])),
                Tables\Actions\Action::make('close')
                    ->label('Clôturer')
                    ->icon('heroicon-o-x-circle')
                    ->color('gray')
                    ->action(fn (Devis $record) => $record->update(['status' => 'closed']))
                    ->visible(fn (Devis $record) => $record->status !== 'closed'),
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
            'index' => Pages\ListDevis::route('/'),
            'view'  => Pages\ViewDevis::route('/{record}'),
        ];
    }
}
