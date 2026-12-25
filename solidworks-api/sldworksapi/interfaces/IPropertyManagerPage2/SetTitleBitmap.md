---
type: method
interface: IPropertyManagerPage2
member: SetTitleBitmap
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: unknown
categories: [ui]
---

# IPropertyManagerPage2.SetTitleBitmap

Obsolete. Superseded by IPropertyManagerPage2::SetTitleBitmapx64.

This method is unsafe to use with 64-bit SOLIDWORKS, i.e. all versions since SOLIDWORKS 2016.

The 32-bit integer returned may be to small to contain the 64-bit window handle/pointer, and will be truncated silently. A critical exception will occur sometime later, when the truncated handle/pointer is used.

Sets the bitmap to display in the title of this PropertyManager page.

## Signature

```csharp
System.Boolean SetTitleBitmap(System.Int32 ModuleHandle, System.Int32 Identifier)
```

## Parameters

- `ModuleHandle` (System.Int32)
- `Identifier` (System.Int32)

## Remarks

All applications are required to be compatible with SOLIDWORKS x64. You must replace all calls to 32-bit only APIs with calls to their 64-bit safe counterparts.

See Eliminating 32-bit only API use for more information.
