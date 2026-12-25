---
type: method
interface: ISelectionSetFolder
member: GetSelectionSetByName
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [selections, ui]
---

# ISelectionSetFolder.GetSelectionSetByName

Gets the specified selection set.

## Signature

```csharp
System.Object GetSelectionSetByName(System.String Name)
```

## Parameters

- `Name` (System.String): Name of the selection set

## Return Value

Selection set

## Remarks

To get the name of a selection folder to pass to this method, you can traverse items in the FeatureManager design tree. See the examples.

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Get Objects in Selection Set (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Objects_in_Selection_Set_Example_CSharp.htm)
- [Get Objects in Selection Set (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Objects_in_Selection_Set_Example_VBNET.htm)
- [Get Objects in Selection Set (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Objects_in_Selection_Set_Example_VB.htm)

## See Also

- `ISelectionSetFolder.GetSelectionSets`
