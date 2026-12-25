---
type: property
interface: IDisplayDimension
member: MaxWitnessLineLength
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [dimensions]
readonly: false
---

# IDisplayDimension.MaxWitnessLineLength

Gets or sets the maximum length of dimension extension lines.

## Signature

```csharp
System.Double MaxWitnessLineLength {get; set;}
```

## Return Value

Length

## Remarks

After using this property, use IModelDoc2::GraphicsRedraw2 to redraw the graphics window to see your changes.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Set and Get Maximum Extension Line Length (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_and_Get_Maximum_Extension_Line_Length_Example_VB.htm)

## See Also

- `IDisplayDimension.SmartWitness`
- `IDisplayDimension.WitnessVisibility`
