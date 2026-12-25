---
type: method
interface: IBody2
member: GetTrackingIDs
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents, geometry]
---

# IBody2.GetTrackingIDs

Gets the tracking IDs assigned to this body.

## Signature

```csharp
System.Int32 GetTrackingIDs(System.Int32 TrackingCookie, out System.Object TrackingIDs)
```

## Parameters

- `TrackingCookie` (System.Int32): Cookie obtained from ISldWorks::RegisterTrackingDefinition
- `TrackingIDs` (System.Object): Array of tracking IDs on this body

## Return Value

Status as defined by swTrackingIDError_e

## Remarks

See Tracking IDs for more information.

## Availability

SolidWork 2009 FCS, Revision Number 17.0

## Examples

- [Get, Set, and Remove Tracking IDs on Body (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Set_And_Remove_Tracking_IDs_On_Body_Example_VB.htm)

## See Also

- `IBody2.IGetTrackingIDs`
- `IBody2.RemoveTrackingID`
- `IBody2.SetTrackingID`
- `IModelDocExtension.FindTrackedObjects`
