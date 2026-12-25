---
type: property
interface: IMassProperty2
member: UseSystemUnits
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [documents]
readonly: false
---

# IMassProperty2.UseSystemUnits

Gets or sets whether to use system units or document units when calculating mass properties.

## Signature

```csharp
System.Boolean UseSystemUnits {get; set;}
```

## Return Value

True to use system units, false to use document units

## Remarks

The default value is true. Thus, system units (meters, radians, and kilograms) are used by default. All properties returning a value are adjusted accordingly.

## Availability

SOLIDWORKS 2020 SP0 and later

## Examples

- [IMassProperty2](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IMassProperty2.html)
