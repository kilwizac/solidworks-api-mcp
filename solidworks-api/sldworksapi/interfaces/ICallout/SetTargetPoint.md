---
type: method
interface: ICallout
member: SetTargetPoint
returns: void
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [ui]
---

# ICallout.SetTargetPoint

Sets the target point for the specified row in this callout.

## Signature

```csharp
void SetTargetPoint(System.Int32 RowID, System.Double XPos, System.Double YPos, System.Double ZPos)
```

## Parameters

- `RowID` (System.Int32): Row in callout
- `XPos` (System.Double): x coordinate for this target point
- `YPos` (System.Double): y coordinate for this target point
- `ZPos` (System.Double): z coordinate for this target poi

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15

## Examples

- [Create Multi-row Callouts (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Multi-row_Callouts_Example_VB.htm)
- [Create a Callout Independent of a Selection (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_a_Callout_Independent_of_a_Selection_Example_CSharp.htm)
- [Create a Callout Independent of a Selection (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_a_Callout_Independent_of_a_Selection_Example_VBNET.htm)
- [Create a Callout Independent of a Selection (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_a_Callout_Independent_of_a_Selection_Example_VB.htm)

## See Also

- `ICallout.GetTargetPoint`
- `ICallout.UpdatePosition`
