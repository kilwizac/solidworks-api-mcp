---
type: method
interface: IModelDocExtension
member: SaveSelection
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [core, file-io, selections, ui]
---

# IModelDocExtension.SaveSelection

Creates a new selection set containing the selected entities.

## Signature

```csharp
System.Object SaveSelection(out System.Int32 Status)
```

## Parameters

- `Status` (System.Int32): 1 if a selection set is created, 0 if not

## Return Value

Selection set

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Create and Delete Selection Sets (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Delete_Selection_Sets_Example_CSharp.htm)
- [Create and Delete Selection Sets (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Delete_Selection_Sets_Example_VBNET.htm)
- [Create and Delete Selection Sets (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Delete_Selection_Sets_Example_VB.htm)

## See Also

- `ISelectionSetFolder`
- `ISelectionSetItem`
- `ISelectionSet.RemoveSelectionSet`
