---
type: method
interface: IPropertyManagerPageWindowFromHandle
member: SetWindowHandlex64
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [ui]
---

# IPropertyManagerPageWindowFromHandle.SetWindowHandlex64

Sets the handle of this .NET control on 64-bit machines.

## Signature

```csharp
System.Boolean SetWindowHandlex64(System.Int64 WindowHandle)
```

## Parameters

- `WindowHandle` (System.Int64): 64-bit handle of the .NET control

## Return Value

True if handle is set, false if not

## Remarks

This method is only available through early binding and with 64-bit versions of the SOLIDWORKS Design software.

You must call this method to initialize the .NET control handle whenever you call IPropertyManagerPage2::Show2, because .NET control handles are destroyed with their forms when the PropertyManager page closes.

## Availability

SOLIDWORKS 2010 SP0 and later

## Examples

- [IPropertyManagerPageWindowFromHandle](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IPropertyManagerPageWindowFromHandle.html)
