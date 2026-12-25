---
type: method
interface: IEdge
member: IGetTrackingIDs
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents, geometry]
---

# IEdge.IGetTrackingIDs

Gets the tracking IDs assigned to this edge.

## Signature

```csharp
System.Int32 IGetTrackingIDs(System.Int32 TrackingCookie, System.Int32 Count, out System.Int32 TrackingIDs)
```

## Parameters

- `TrackingCookie` (System.Int32): Cookie obtained from ISldWorks::RegisterTrackingDefinition
- `Count` (System.Int32): Number of tracking IDs on this edge
- `TrackingIDs` (System.Int32):

  - in-process, unmanaged C++: Pointer to an array of tracking IDs on this edge

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Return Value

Status as defined by swTrackingIDError_e

## Remarks

Before calling this method, call IEdge::GetTrackingIDsCount to determine Count.

See Tracking IDs for more information.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `IEdge.GetTrackingIDs`
- `IEdge.RemoveTrackingID`
- `IEdge.SetTrackingID`
- `IModelDocExtension.FindTrackedObjects`
