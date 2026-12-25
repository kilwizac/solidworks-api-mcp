---
type: method
interface: IGtol
member: CanConvertFormat
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2023 SP0
categories: [dimensions]
---

# IGtol.CanConvertFormat

Gets whether this Gtol can be converted to the current format.

## Signature

```csharp
System.Boolean CanConvertFormat()
```

## Return Value

True if can be converted, false if not

## Remarks

If this method returns true, call IGtol::ConvertFormat to convert the Gtol to the current format.

## Availability

SOLIDWORKS 2023 FCS, Revision Number 31

## Examples

See the IGtolFrame examples.
