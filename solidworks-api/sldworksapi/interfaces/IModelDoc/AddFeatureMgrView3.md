---
type: method
interface: IModelDoc
member: AddFeatureMgrView3
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: unknown
categories: [features, ui]
---

# IModelDoc.AddFeatureMgrView3

Obsolete. Superseded by IModelDocExtension::AddFeatureMgrView3x64.

This method is unsafe to use with 64-bit SOLIDWORKS, i.e. all versions since SOLIDWORKS 2016.

The 32-bit integer returned may be to small to contain the 64-bit window handle/pointer, and will be truncated silently. A critical exception will occur sometime later, when the truncated handle/pointer is used.

## Signature

```csharp
System.Boolean AddFeatureMgrView3(ref System.Int32 Bitmap, ref System.Int32 AppView, System.String ToolTip, System.Int32 WhichPane)
```

## Parameters

- `Bitmap` (System.Int32)
- `AppView` (System.Int32)
- `ToolTip` (System.String)
- `WhichPane` (System.Int32)

## Remarks

All applications are required to be compatible with SOLIDWORKS x64. You must replace all calls to 32-bit only APIs with calls to their 64-bit safe counterparts.

See Eliminating 32-bit only API use for more information.
