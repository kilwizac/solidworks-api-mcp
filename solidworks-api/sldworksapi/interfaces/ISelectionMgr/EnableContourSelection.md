---
type: property
interface: ISelectionMgr
member: EnableContourSelection
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [documents, selections]
readonly: false
---

# ISelectionMgr.EnableContourSelection

Enables and disables contour selection.

## Signature

```csharp
System.Boolean EnableContourSelection {get; set;}
```

## Return Value

True to enable contour selection, false to disable it

## Remarks

This property enables you to select regions that are defined by single, multiple, open, or closed sketch boundaries. See the SOLIDWORKS Help for more information about selecting contours.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## Examples

- [Enable Contour Selection (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Enable_Contour_Selection_Example_VB.htm)
- [Enable Contour Selection (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Enable_Contour_Selection_Example_VBNET.htm)
- [Enable Contour Selection (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Enable_Contour_Selection_Example_CSharp.htm)

## See Also

- `ISelectionMgr.EnableSelection`
