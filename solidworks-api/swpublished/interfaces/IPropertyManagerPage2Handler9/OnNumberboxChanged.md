---
type: method
interface: IPropertyManagerPage2Handler9
member: OnNumberboxChanged
returns: void
docset: swpublished
deprecated: false
since_version: 2012 SP0
categories: [documents]
---

# IPropertyManagerPage2Handler9.OnNumberboxChanged

Called when a user changes the value in the number box on a PropertyManager page.

## Signature

```csharp
void OnNumberboxChanged(System.Int32 Id, System.Double Value)
```

## Parameters

- `Id` (System.Int32): ID of the number box
- `Value` (System.Double): Value in the number box

## Remarks

By default, this method receives a notification every time the value in the number box changes while the slider is being dragged or spun. Numerous notifications result in numerous calls to the handler, which is okay if your application responds quickly to each call. However, if your application responds slowly, then a performance bottleneck might occur.

Set IPropertyManagerPageNumberbox::Style to swPropMgrPageNumberBoxStyle_e.swPropMgrPageNumberBoxStyle_SupressNotifyWhileTracking to receive only one notification while the slider is being dragged or spun. IPropertyManagerPage2Handler9::OnNumberboxTrackingCompleted receives a notification when dragging or spinning of the slider is completed.

## Availability

SOLIDWORKS 2012 SP0 and later

## Examples

- [IPropertyManagerPage2Handler9](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.swpublished~SolidWorks.Interop.swpublished.IPropertyManagerPage2Handler9.html)
