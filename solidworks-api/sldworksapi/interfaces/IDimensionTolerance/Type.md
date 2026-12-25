---
type: property
interface: IDimensionTolerance
member: Type
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [dimensions]
readonly: false
---

# IDimensionTolerance.Type

Gets or sets the type of tolerance.

## Signature

```csharp
System.Int32 Type {get; set;}
```

## Return Value

Type of tolerance as defined in swTolType_e (see Remarks)

## Remarks

In SOLIDWORKS 2016 and later, use ICalloutVariable::ToleranceType to set the type of tolerance for a hole's display dimension with multiple values in a callout. Calling IDimensionTolerance::Type to set the type of tolerance for a hole's display dimension with multiple values in a callout does not override ICalloutVariable::ToleranceType's setting.

To see the effects of changing the tolerance type, use IModelDoc2::GraphicsRedraw2.

## Availability

SOLIDWORKS 2006 SP0 and later

## Examples

- [IDimensionTolerance](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.IDimensionTolerance.html)
