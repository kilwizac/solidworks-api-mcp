---
type: method
interface: IGtol
member: ConvertFormat
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2023 SP0
categories: [dimensions]
---

# IGtol.ConvertFormat

Converts this Gtol to the current format.

## Signature

```csharp
System.Int32 ConvertFormat()
```

## Return Value

0 if successfully converted, otherwise error code as defined by swGtolFormatConversionError_e

## Remarks

Before calling this method, use IGtol::CanConvertFormat to determine whether conversion is possible.

If unsupported data are in this older Gtol, then this method will fail.

## Availability

SOLIDWORKS 2023 SP0 and later

## Examples

- [IGtolFrame](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IGtolFrame.html)
