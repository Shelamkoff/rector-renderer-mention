/**
 * Create a read-only mention renderer that shares the editor widget schema.
 * @param {string} [trigger='@'] Presentation trigger used before the mention label.
 * @returns {import('@shelamkoff/rector-model/renderer/runtimeTypes.js').InlineWidgetRenderer<{id:string,name:string}>}
 */
export function createMentionRenderer(trigger?: string): import("@shelamkoff/rector-model/renderer/runtimeTypes.js").InlineWidgetRenderer<{
    id: string;
    name: string;
}>;
