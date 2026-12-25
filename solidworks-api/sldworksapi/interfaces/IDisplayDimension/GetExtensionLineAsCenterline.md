---
type: method
interface: IDisplayDimension
member: GetExtensionLineAsCenterline
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [dimensions]
---

# IDisplayDimension.GetExtensionLineAsCenterline

Gets whether the specified extension line is a centerline.

## Signature

```csharp
System.Boolean GetExtensionLineAsCenterline(System.Int16 ExtIndex, ref System.Boolean Centerline)
```

The help page gives `Centerline` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `ExtIndex` (System.Int16): Index of extension line
- `Centerline` (System.Boolean): True if the extension line is a centerline, false if not

## Return Value

True if successful, false if not

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0
