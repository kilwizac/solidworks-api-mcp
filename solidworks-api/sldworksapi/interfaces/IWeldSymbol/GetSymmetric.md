---
type: method
interface: IWeldSymbol
member: GetSymmetric
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [dimensions]
---

# IWeldSymbol.GetSymmetric

Gets whether this weld symbol is a symmetric weld.

## Signature

```csharp
System.Int32 GetSymmetric()
```

## Return Value

Value indicating whether this is a symmetric weld, and if not, whether the dashed line is above or below the horizontal line as defined in swWeldSymbolSymmetric_e

## Remarks

To set a weld symbol to a symmetric weld, use IWeldSymbol::SetSymmetric.

## Availability

SOLIDWORKS 1999 and later

## Examples

- [IWeldSymbol](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IWeldSymbol.html)
