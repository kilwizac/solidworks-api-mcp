---
type: method
interface: ILoop2
member: GetTrackingIDs
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents]
---

# ILoop2.GetTrackingIDs

Gets the tracking IDs assigned to this loop.

## Signature

```csharp
System.Int32 GetTrackingIDs(System.Int32 TrackingCookie, out System.Object TrackingIDs)
```

## Parameters

- `TrackingCookie` (System.Int32): Cookie obtained from ISldWorks::RegisterTrackingDefinition
- `TrackingIDs` (System.Object): Array of tracking IDs on this loop

## Return Value

Status as defined by swTrackingIDError_e

## Remarks

See Tracking IDs for more information.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `ILoop2.GetTrackingIDsCount`
- `ILoop2.IGetTrackingIDs`
- `ILoop2.RemoveTrackingID`
- `ILoop2.SetTrackingID`
- `IModelDocExtension.FindTrackedObjects`
