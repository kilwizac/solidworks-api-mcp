---
type: method
interface: IPropertyManagerPage2Handler9
member: OnActiveXControlCreated
returns: System.Int32
docset: swpublished
deprecated: false
since_version: 2012 SP0
categories: [documents]
---

# IPropertyManagerPage2Handler9.OnActiveXControlCreated

Called when an attempt to create an ActiveX control on the PropertyManager page occurs.

## Signature

```csharp
System.Int32 OnActiveXControlCreated(System.Int32 Id, System.Boolean Status)
```

## Parameters

- `Id` (System.Int32): ID of this ActiveX control
- `Status` (System.Boolean): True if the ActiveX control creation was successful, false if not

## Return Value

Action to take if the creation of the ActiveX control failed as defined in swHandleActiveXCreationFailure (see Remarks)

## Remarks

When the ActiveX control is created, the program creating the PropertyManager page should receive notification from this handler. Specify one of the available enumerators for this handler's return value:
- swHandleActiveXCreationFailure_Cancel. Continue creating the PropertyManager page without the ActiveX control. This is the default.
- swHandleActiveXCreationFailure_Retry. Try to create the ActiveX control again. You can reuse the IPropertyManagerPageActiveX::SetClass method to change the control ID or the license key to perhaps use another similar control or another version of the control, and then specify swHandleActiveXCreationFailure_Retry. Avoid an endless loop situation.
- swHandleActiveXCreationFailure_Continue. Cancel creating PropertyManager page. For example, it might be that the PropertyManager page is useless without the control, so the calling add-in might want to quit and handle the situation on its own.

For example, if the control is created successfully, then SOLIDWORKS passes true for Status to the add-in and the return value is ignored. If the control fails to be created, SOLIDWORKS passes false for Status to the add-in and the return value is swHandleActiveXCreationFailure_Continue.

Do not call IPropertyManagerPageActiveX::GetControl to get the interface object for this ActiveX control.

You cannot get a reference to the ActiveX control inside this event handler because the page is not displayed when this notification is sent. You can only get the reference to the control after the PropertyManager page is displayed.

## Availability

SOLIDWORKS 2012 SP0 and later

## Examples

- [IPropertyManagerPage2Handler9](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.swpublished~SolidWorks.Interop.swpublished.IPropertyManagerPage2Handler9.html)
