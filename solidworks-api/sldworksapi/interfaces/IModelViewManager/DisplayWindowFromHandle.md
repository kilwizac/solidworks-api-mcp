---
type: method
interface: IModelViewManager
member: DisplayWindowFromHandle
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: 2011 SP0
categories: [ui]
---

# IModelViewManager.DisplayWindowFromHandle

Obsolete. Superseded by IModelViewManager::DisplayWindowFromHandlex64.

This method is unsafe to use with 64-bit SOLIDWORKS, i.e. all versions since SOLIDWORKS 2016.

The 32-bit integer returned may be to small to contain the 64-bit window handle/pointer, and will be truncated silently. A critical exception will occur sometime later, when the truncated handle/pointer is used.

Displays a .NET control in this model view.

## Signature

```csharp
System.Boolean DisplayWindowFromHandle(System.String Name, System.Int32 WindowHandle, System.Boolean SplitWindow)
```

## Parameters

- `Name` (System.String): User-defined label that appears on the tab
- `WindowHandle` (System.Int32): Handle of the .NET control
- `SplitWindow` (System.Boolean): True to add a splitter window, false to not

## Return Value

True if .NET control is created, false if not

## Remarks

All applications are required to be compatible with SOLIDWORKS x64. You must replace all calls to 32-bit only APIs with calls to their 64-bit safe counterparts.

See Eliminating 32-bit only API use for more information.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## See Also

- `IModelViewManager.CreateFeatureMgrWindowFromHandle`
