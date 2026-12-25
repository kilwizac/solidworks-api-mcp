---
type: method
interface: ISilhouetteEdge
member: Select2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [drawings, geometry, selections]
---

# ISilhouetteEdge.Select2

Selects the silhouette edge in the active drawing view.

## Signature

```csharp
System.Boolean Select2(System.Boolean Append, SelectData Data)
```

## Parameters

- `Append` (System.Boolean): True appends this selection to the selection list, false replaces the selection list with this selection
- `Data` (SelectData): SelectData object

## Return Value

True if the selection is successful, false if not

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## Examples

- [Select Silhouette Edge Attached to Note (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_Silhouette_Edge_Attached_to_Note_Example_CSharp.htm)
- [Select Silhouette Edge Attached to Note (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_Silhouette_Edge_Attached_to_Note_Example_VBNET.htm)
- [Select Silhouette Edge Attached to Note (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_Silhouette_Edge_Attached_to_Note_Example_VB.htm)
