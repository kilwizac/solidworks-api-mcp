---
type: interface
interface: IBalloonStack
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [dimensions]
---

# IBalloonStack

Allows access to the properties that apply to a balloon stack, such as the direction of the stack.

## Remarks

Each of the notes in a balloon stack are individual notes. You must use the INote interface to get and set properties of individual notes, such as the text itself.

## Examples

- [Add Balloon to Stacked Balloon (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Balloon_to_Stacked_Balloon_Example_CSharp.htm)
- [Add Balloon to Stacked Balloon (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Balloon_to_Stacked_Balloon_Example_VBNET.htm)
- [Add Balloon to Stacked Balloon (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Balloon_to_Stacked_Balloon_Example_VB.htm)

## See Also

- `IModelDocExtension.InsertStackedBalloon`

## Accessors

- `INote.GetBalloonStack`
