---
type: method
interface: IEdge
member: GetTrackingIDs
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents, geometry]
---

# IEdge.GetTrackingIDs

Gets the tracking IDs assigned to this edge.

## Signature

```csharp
System.Int32 GetTrackingIDs(System.Int32 TrackingCookie, out System.Object TrackingIDs)
```

## Parameters

- `TrackingCookie` (System.Int32): Cookie obtained from ISldWorks::RegisterTrackingDefinition
- `TrackingIDs` (System.Object): Array of tracking IDs on this edge

## Return Value

Status as defined by swTrackingIDError_e

## Remarks

See Tracking IDs for more information.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Get, Set, and Remove Tracking IDs on Edge (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Set_And_Remove_Tracking_IDs_On_Edge_Example_VB.htm)

## See Also

- `IEdge.GetTrackingIDsCount`
- `IEdge.IGetTrackingIDs`
- `IEdge.RemoveTrackingID`
- `IEdge.SetTrackingID`
- `IModelDocExtension.FindTrackedObjects`
