---
type: property
interface: IConfiguration
member: BOMPartNoSource
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2004 SP4
categories: [documents, parts]
readonly: false
---

# IConfiguration.BOMPartNoSource

Gets or sets the source of the part number used in the BOM table.

## Signature

```csharp
System.Int32 BOMPartNoSource {get; set;}
```

## Return Value

Source of part number as defined in swBOMPartNumberSource_e

## Remarks

If you specify this property with anything other than swBOMPartNumberSource_e.swBOMPartNumber_UserSpecified, then IConfiguration::AlternateName is set to an empty string.

## Availability

SOLIDWORKS 2004 SP4, Revision Number 12.4

## Examples

- [Change Configuration Properties (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Configuration_Properties_Example_VB.htm)

## See Also

- `IConfiguration.Name`
- `IConfiguration.UseAlternateNameInBOM`
