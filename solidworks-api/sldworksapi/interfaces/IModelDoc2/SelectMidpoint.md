---
type: method
interface: IModelDoc2
member: SelectMidpoint
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, selections, ui]
---

# IModelDoc2.SelectMidpoint

Puts the midpoint (swSelMIDPOINTS) of that edge on the selection list and removes the edge from the selection list when an edge is selected.

## Signature

```csharp
void SelectMidpoint()
```

## Remarks

If the edge whose midpoint is desired is already on the selection list and you use IModelDocExtension::SelectByID2 to select it again, then IModelDoc2::SelectMidpoint leaves both the edge and the point on the selection list.

This method does not support 3D sketches.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Select the Midpoint of an Edge (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Put_a_Midpoint_on_an_Edge_Example_VB.htm)
- [Select the Midpoint of an Edge (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Put_a_Midpoint_on_an_Edge_Example_VBNET.htm)
- [Select the Midpoint of an Edge (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Put_a_Midpoint_on_an_Edge_Example_CSharp.htm)
