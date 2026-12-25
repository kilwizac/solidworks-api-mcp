---
type: method
interface: IVertex
member: SetTrackingID
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents, geometry]
---

# IVertex.SetTrackingID

Assigns a tracking ID to this vertex.

## Signature

```csharp
System.Int32 SetTrackingID(System.Int32 TrackingCookie, System.Int32 TrackingID)
```

## Parameters

- `TrackingCookie` (System.Int32): Cookie obtained from ISldWorks::RegisterTrackingDefinition
- `TrackingID` (System.Int32):

  Application-defined value for the tracking ID

  | Value | Action |
  |---|---|
  | >0 | Vertex is tracked |
  | 0 | Tracking of vertex is stopped |

## Return Value

Status as defined by swTrackingIDError_e

## Remarks

You can assign tracking IDs to bodies, edges, faces, loops, and vertices in parts and assemblies only; you cannot assign tracking IDs to these entities in drawings. See Tracking IDs for more information.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Get, Set, and Remove Tracking IDs on Vertex (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Set_And_Remove_Tracking_IDs_On_Vertex_Example_VB.htm)

## See Also

- `IVertex.GetTrackingIDs`
- `IVertex.RemoveTrackingID`
- `IVertex.IGetTrackingIDs`
- `IVertex.GetTrackingIDsCount`
- `IModelDocExtension.FindTrackedObjects`
