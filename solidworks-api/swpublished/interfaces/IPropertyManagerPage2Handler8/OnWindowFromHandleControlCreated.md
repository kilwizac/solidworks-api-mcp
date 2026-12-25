---
type: method
interface: IPropertyManagerPage2Handler8
member: OnWindowFromHandleControlCreated
returns: System.Int32
docset: swpublished
deprecated: true
since_version: 2011 SP0
categories: [documents]
---

# IPropertyManagerPage2Handler8.OnWindowFromHandleControlCreated

Obsolete. Superseded by IPropertyManagerPage2Handler9::OnWindowFromHandleControlCreated.

## Signature

```csharp
System.Int32 OnWindowFromHandleControlCreated(System.Int32 Id, System.Boolean Status)
```

## Parameters

- `Id` (System.Int32): ID of this .NET control
- `Status` (System.Boolean): True if the .NET control is successfully created; false if not

## Return Value

If Status = true, return nothing

If Status = false, return an action as defined in swHandleWindowFromHandleCreationFailure_e

(see Remarks)

## Remarks

If the .NET control is not successfully created (Status = false), the program creating the PropertyManager page should receive notification from this handler. Return one of the following options in swHandleWindowFromHandleCreationFailure_e:
- swHandleWindowFromHandleCreationFailure_Cancel. Continue creating the PropertyManager page without the .NET control. This is the default.
- swHandleWindowFromHandleCreationFailure_Retry. Try to create the .NET control again. You can call the IPropertyManagerPageWindowFromHandle::SetWindowHandle method to change the .NET control handle to perhaps use another similar control or another version of the control, and then return swHandleWindowFromHandleCreationFailure_Retry. Avoid an endless loop situation.
- swHandleWindowFromHandleCreationFailure_Continue. Cancel creating PropertyManager page. For example, it might be that the PropertyManager page is useless without the control, so the calling add-in might want to quit and handle the situation on its own.

For example if the control is created successfully, then SOLIDWORKS passes Status = true to the add-in, and nothing is returned. If the control fails to be created, SOLIDWORKS passes Status = false to the add-in, and the handler returns swHandleWindowFromHandleCreationFailure_Continue.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0
