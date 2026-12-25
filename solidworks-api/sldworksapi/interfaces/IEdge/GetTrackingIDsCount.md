---
type: method
interface: IEdge
member: GetTrackingIDsCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents, geometry]
---

# IEdge.GetTrackingIDsCount

Gets the number of tracking IDs on this edge.

## Signature

```csharp
System.Int32 GetTrackingIDsCount(System.Int32 TrackingCookie)
```

## Parameters

- `TrackingCookie` (System.Int32): Cookie obtained from ISldWorks::RegisterTrackingDefinition

## Return Value

NUmber of tracking IDs on this edge

## Remarks

Call this method before calling IEdge::IGetTrackingIDs to determine the size for that array.

See Tracking IDs for more information.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Get, Set, and Remove Tracking IDs on Edge (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Set_And_Remove_Tracking_IDs_On_Edge_Example_VB.htm)

## See Also

- `IEdge.GetTrackingIDs`
- `IEdge.IGetTrackingIDs`
- `IEdge.RemoveTrackingID`
- `IEdge.SetTrackingID`
- `IModelDocExtension.FindTrackedObjects`
