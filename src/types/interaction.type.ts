import { Button } from "./button.type";
import { Command } from "./command.type";
import { CommandContext } from "./command-context.type";
import { EmbedEntry } from "./embed.type";
import { Modal } from "./modal.type";
import { SelectMenu } from "./select-menu.type";
import * as discord from "discord.js";

export type AnyInteraction =
Button | Modal | SelectMenu | Command | CommandContext | EmbedEntry | Event;

export type AnyInteractionType =
    discord.ChatInputCommandInteraction | discord.ButtonInteraction | discord.ModalSubmitInteraction |
    discord.SelectMenuInteraction | discord.ContextMenuCommandInteraction | discord.AutocompleteInteraction |
    discord.MessageComponentInteraction | discord.Interaction | discord.BaseInteraction | discord.CommandInteraction;
