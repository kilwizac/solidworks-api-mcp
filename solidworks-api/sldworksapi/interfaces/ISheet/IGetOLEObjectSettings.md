---
type: method
interface: ISheet
member: IGetOLEObjectSettings
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: unknown
categories: [drawings]
---

# ISheet.IGetOLEObjectSettings

Obsolete. Superseded by ISwOLEObjectAspect, ISwOLEObject::Boundaries, ISWOLEObject::IGetBoundaries, ISwOLEObject::ISetBoundaries, ISwOLEObject::IGetBuffer, and ISwOLEObject::Buffer.

## Signature

```csharp
System.Boolean IGetOLEObjectSettings(System.Int32 Index, ref System.Int32 ByteCount, ref System.Int32 Aspect, ref System.Double Position)
```

The help page gives `Aspect`, `ByteCount` and `Position` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `Index` (System.Int32)
- `ByteCount` (System.Int32)
- `Aspect` (System.Int32)
- `Position` (System.Double)
