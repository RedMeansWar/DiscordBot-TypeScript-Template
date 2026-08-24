import { Collection } from "discord.js";
import { Button } from "src/types/button.type";
import { Command } from "src/types/command.type";
import { EmbedEntry } from "src/types/embed.type";
import { Modal } from "src/types/modal.type";
import { SelectMenu } from "src/types/select-menu.type";
import { Event } from "src/types/event.type";

export const commandRegistry        = new Collection<string, Command>();
export const embedRegistry          = new Collection<string, EmbedEntry>();
export const buttonRegistry         = new Collection<string, Button>();
export const modalRegistry          = new Collection<string, Modal>();
export const menuRegistry           = new Collection<string, SelectMenu>();
export const eventRegistry: Event[] = [];
