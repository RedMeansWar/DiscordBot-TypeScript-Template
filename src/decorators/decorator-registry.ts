import { Button } from "@bot-types/button.type";
import { Command } from "@bot-types/command.type";
import { EmbedEntry } from "@bot-types/embed.type";
import { Event } from "@bot-types/event.type";
import { Modal } from "@bot-types/modal.type";
import { SelectMenu } from "@bot-types/select-menu.type";
import { Collection } from "discord.js";

export const commandRegistry        = new Collection<string, Command>();
export const embedRegistry          = new Collection<string, EmbedEntry>();
export const buttonRegistry         = new Collection<string, Button>();
export const sharedButtonRegistry   = new Collection<string, Button>();
export const modalRegistry          = new Collection<string, Modal>();
export const sharedModalRegistry    = new Collection<string, Modal>();
export const menuRegistry           = new Collection<string, SelectMenu>();
export const sharedMenuRegistry     = new Collection<string, SelectMenu>();
export const eventRegistry: Event[] = [];
