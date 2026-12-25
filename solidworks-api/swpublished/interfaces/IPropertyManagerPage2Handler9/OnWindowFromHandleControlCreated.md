---
type: method
interface: IPropertyManagerPage2Handler9
member: OnWindowFromHandleControlCreated
returns: System.Int32
docset: swpublished
deprecated: false
since_version: 2012 SP0
categories: [documents]
---

# IPropertyManagerPage2Handler9.OnWindowFromHandleControlCreated

Called when an attempt is made to create a .NET control on the PropertyManager page.

## Signature

```csharp
System.Int32 OnWindowFromHandleControlCreated(System.Int32 Id, System.Boolean Status)
```

## Parameters

- `Id` (System.Int32): ID of the .NET control
- `Status` (System.Boolean): True if the .NET control is successfully created, false if not

## Return Value

If Status equals:
- true, then return nothing
- false, then return an action as defined in swHandleWindowFromHandleCreationFailure_e

## Remarks

If the .NET control is not successfully created (i.e., Status = false), then the program creating the PropertyManager page should receive notification from this handler. Return one of the following options in swHandleWindowFromHandleCreationFailure_e:
- swHandleWindowFromHandleCreationFailure_Cancel. Continue creating the PropertyManager page without the .NET control. This is the default.
- swHandleWindowFromHandleCreationFailure_Retry. Try to create the .NET control again. You can call the IPropertyManagerPageWindowFromHandle::SetWindowHandle method to change the .NET control handle to perhaps use another similar control or another version of the control and then return swHandleWindowFromHandleCreationFailure_Retry. Avoid an endless loop situation.
- swHandleWindowFromHandleCreationFailure_Continue. Cancel creating the PropertyManager page. For example, it might be that the PropertyManager page is useless without the control, so the calling add-in might want to quit and handle the situation on its own.

If the control is created successfully, then SOLIDWORKS passes Status = true to the add-in and nothing is returned. If the control fails to be created, SOLIDWORKS passes Status = false to the add-in and the handler returns swHandleWindowFromHandleCreationFailure_Continue.

## Availability

SOLIDWORKS 2012 SP0 and later

## Examples

- [IPropertyManagerPage2Handler9](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.swpublished~SolidWorks.Interop.swpublished.IPropertyManagerPage2Handler9.html)
