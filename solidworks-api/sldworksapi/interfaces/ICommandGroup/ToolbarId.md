---
type: property
interface: ICommandGroup
member: ToolbarId
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [ui]
readonly: true
---

# ICommandGroup.ToolbarId

Gets the toolbar ID of this CommandGroup.

## Signature

```csharp
System.Int32 ToolbarId {get;}
```

## Return Value

Toolbar ID of this CommandGroup

## Remarks

Use this property when dragging a toolbar button from one toolbar (native SOLIDWORKS or a CommandGroup toolbar) to another toolbar (native SOLIDWORKS or a CommandGroup toolbar).

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14

## Examples

- [Create Flyouts in the CommandManager (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Flyouts_in_the_CommandManager_Example_VBNET.htm)
- [Create Flyouts in the CommandManager (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Flyouts_in_the_CommandManager_Example_CSharp.htm)

## See Also

- `ICommandGroup.HasToolbar`
