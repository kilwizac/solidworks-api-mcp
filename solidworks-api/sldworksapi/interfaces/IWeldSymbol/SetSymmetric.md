---
type: method
interface: IWeldSymbol
member: SetSymmetric
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [dimensions]
---

# IWeldSymbol.SetSymmetric

Sets whether this weld symbol is a symmetric weld.

## Signature

```csharp
System.Boolean SetSymmetric(System.Int32 Symmetric)
```

## Parameters

- `Symmetric` (System.Int32): Value indicating whether this should be a symmetric weld, and if not, whether the dashed line is above or below the horizontal line as defined in swWeldSymbolSymmetric_e

## Remarks

To get whether a weld symbol is a symmetric weld, use IWeldSymbol::GetSymmetric.

## Availability

SOLIDWORKS 1999 and later

## Examples

- [IWeldSymbol](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IWeldSymbol.html)
