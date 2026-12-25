---
type: method
interface: IBody2
member: RemoveTrackingID
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents, geometry]
---

# IBody2.RemoveTrackingID

Removes a tracking ID assigned to this body.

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

## Examples

- [Get, Set, and Remove Tracking IDs on Body (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Set_And_Remove_Tracking_IDs_On_Body_Example_VB.htm)

## See Also

- `IBody2.GetTrackingIDs`
- `IBody2.SetTrackingID`
- `IBody2.GetTrackingIDsCount`
- `IBody2.IGetTrackingIDs`
- `IModelDocExtension.FindTrackedObjects`
