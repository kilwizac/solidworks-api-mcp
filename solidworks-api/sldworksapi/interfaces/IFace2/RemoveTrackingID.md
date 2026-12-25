---
type: method
interface: IFace2
member: RemoveTrackingID
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents, geometry]
---

# IFace2.RemoveTrackingID

Removes a tracking ID assigned to this face.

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

- [Get, Set, and Remove Tracking IDs on Face (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Set_And_Remove_Tracking_IDs_On_Face_Example_VB.htm)

## See Also

- `IFace2.GetTrackingIDs`
- `IFace2.SetTrackingID`
- `IFace2.GetTrackingIDsCount`
- `IFace2.IGetTrackingIDs`
- `IModelDocExtension.FindTrackedObjects`
