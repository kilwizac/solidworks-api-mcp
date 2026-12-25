---
type: method
interface: ILoop2
member: RemoveTrackingID
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents]
---

# ILoop2.RemoveTrackingID

Removes a tracking ID assigned to this loop.

## Signature

```csharp
System.Int32 RemoveTrackingID(System.Int32 TrackingCookie)
```

## Parameters

- `TrackingCookie` (System.Int32): Cookie obtained from ISldWorks::RegisterTrackingDefinition

## Return Value

Status as defined by swTrackingIDError_e

## Remarks

See Tracking IDs for more information.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `ILoop2.GetTrackingIDs`
- `ILoop2.SetTrackingID`
- `ILoop2.IGetTrackingIDs`
- `IModelDocExtension.FindTrackedObjects`
