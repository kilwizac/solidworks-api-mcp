---
type: method
interface: IPropertyManagerPageWindowFromHandle
member: SetWindowHandle
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: 2010 SP0
categories: [ui]
---

# IPropertyManagerPageWindowFromHandle.SetWindowHandle

Obsolete. Superseded by IPropertyManagerPageWindowFromHandle::SetWindowHandlex64.

This method is unsafe to use with 64-bit SOLIDWORKS, i.e. all versions since SOLIDWORKS 2016.

The 32-bit integer returned may be to small to contain the 64-bit window handle/pointer, and will be truncated silently. A critical exception will occur sometime later, when the truncated handle/pointer is used.

Sets the handle of this .NET control.

## Signature

```csharp
System.Boolean SetWindowHandle(System.Int32 WindowHandle)
```

## Parameters

- `WindowHandle` (System.Int32): Handle of the .NET control

## Return Value

True if handle is set, false if not

## Remarks

All applications are required to be compatible with SOLIDWORKS x64. You must replace all calls to 32-bit only APIs with calls to their 64-bit safe counterparts.

See Eliminating 32-bit only API use for more information.

You must call this method to initialize the .NET control handle whenever you call IPropertyManagerPage2::Show2, because .NET control handles are destroyed with their forms when the PropertyManager page closes.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0
