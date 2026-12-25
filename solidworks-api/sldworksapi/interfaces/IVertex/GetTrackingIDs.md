---
type: method
interface: IVertex
member: GetTrackingIDs
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents, geometry]
---

# IVertex.GetTrackingIDs

Gets the tracking IDs assigned to this vertex.

## Signature

```csharp
System.Int32 GetTrackingIDs(System.Int32 TrackingCookie, out System.Object TrackingIDs)
```

## Parameters

- `TrackingCookie` (System.Int32): Cookie obtained from ISldWorks::RegisterTrackingDefinition
- `TrackingIDs` (System.Object): Array of tracking IDs on this vertex

## Return Value

Status as defined by swTrackingIDError_e

## Remarks

See Tracking IDs for more information.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Get, Set, and Remove Tracking IDs on Vertex (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Set_And_Remove_Tracking_IDs_On_Vertex_Example_VB.htm)

## See Also

- `IVertex.GetTrackingIDsCount`
- `IVertex.IGetTrackingIDs`
- `IVertex.RemoveTrackingID`
- `IVertex.SetTrackingID`
- `IModelDocExtension.FindTrackedObjects`
