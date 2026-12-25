---
type: method
interface: ITaskpaneView
member: DisplayWindowFromHandle
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: 2011 SP0
categories: [ui]
---

# ITaskpaneView.DisplayWindowFromHandle

Obsolete. Superseded by ITaskpaneView::DisplayWindowFromHandlex64.

This method is unsafe to use with 64-bit SOLIDWORKS, i.e. all versions since SOLIDWORKS 2016.

The 32-bit integer returned may be to small to contain the 64-bit window handle/pointer, and will be truncated silently. A critical exception will occur sometime later, when the truncated handle/pointer is used.

## Signature

```csharp
System.Boolean DisplayWindowFromHandle(System.Int32 WindowHandle)
```

## Parameters

- `WindowHandle` (System.Int32): Handle of .NET control

## Return Value

True if .NET control is added, false if not

## Remarks

All applications are required to be compatible with SOLIDWORKS x64. You must replace all calls to 32-bit only APIs with calls to their 64-bit safe counterparts.

See Eliminating 32-bit only API use for more information.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## See Also

- `ITaskpaneView.AddControl`
