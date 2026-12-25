---
type: method
interface: IVertex
member: GetTrackingIDsCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents, geometry]
---

# IVertex.GetTrackingIDsCount

Gets the number of tracking IDs assigned to this vertex.

## Signature

```csharp
System.Int32 GetTrackingIDsCount(System.Int32 TrackingCookie)
```

## Parameters

- `TrackingCookie` (System.Int32): Cookie obtained from ISldWorks::RegisterTrackingDefinition

## Return Value

Number of tracking IDs on this vertex

## Remarks

Call this method before calling IVertex::IGetTrackingIDs to determine the size of the array for that method.

See Tracking IDs for more information.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Get, Set, and Remove Tracking IDs on Vertex (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Set_And_Remove_Tracking_IDs_On_Vertex_Example_VB.htm)

## See Also

- `IVertex.GetTrackingIDs`
- `IVertex.RemoveTrackingID`
- `IVertex.SetTrackingID`
- `IModelDocExtension.FindTrackedObjects`
