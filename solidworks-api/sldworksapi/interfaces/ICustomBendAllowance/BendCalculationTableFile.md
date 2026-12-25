---
type: property
interface: ICustomBendAllowance
member: BendCalculationTableFile
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2025 SP3
categories: [features, file-io]
readonly: false
---

# ICustomBendAllowance.BendCalculationTableFile

Gets or sets the bend calculation table file path name.

## Signature

```csharp
System.String BendCalculationTableFile {get; set;}
```

## Return Value

Bend calculation table file path name

## Remarks

If using this property to set a value for the bend deduction, then the type of custom bend allowance is set to this type. However, the last ICustomBendAllowance property called to set a value also re-sets the type of custom bend allowance to its type.

See the ICustomBendAllowance Remarks.

## Availability

SOLIDWORKS 2025 SP3 and later

## Examples

- [ICustomBendAllowance](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ICustomBendAllowance.html)
