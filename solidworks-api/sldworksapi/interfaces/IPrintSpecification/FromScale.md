---
type: property
interface: IPrintSpecification
member: FromScale
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [documents]
readonly: false
---

# IPrintSpecification.FromScale

Gets or sets the custom "from" scale factor for the current drawing sheet.

## Signature

```csharp
System.Double FromScale {get; set;}
```

## Return Value

"From" scale factor in the From:To scale

## Remarks

This property is valid only if IPrintSpecification::ScaleMethod is set to swPrintSelectionScaleFactor_e.swPrintSelection.

For details about applying a scale factor to the current drawing sheet, see the Print Specification Help topic in the SOLIDWORKS Help.

## Availability

SOLIDWORKS 2015 SP0 and later

## Examples

- [IPrintSpecification](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.IPrintSpecification.html)

## See Also

- `IPrintSpecification.ToScale`
