---
type: property
interface: IConfiguration
member: ChildComponentDisplayInBOM
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2013 SP3
categories: [documents]
readonly: false
---

# IConfiguration.ChildComponentDisplayInBOM

Gets or sets the child component display option of this configuration in the Bill of Materials (BOM) for an assembly or for a cutlist part (weldment and/or sheet metal).

## Signature

```csharp
System.Int32 ChildComponentDisplayInBOM {get; set;}
```

## Return Value

Child component display option as defined in swChildComponentInBOMOption_e

## Availability

SolidWorks 2013 SP3, Revision Number 22.3

## Examples

- [Add Configuration and Promote Child Components in BOM (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Configuration_and_Promote_Child_Components_in_BOM_Example_CSharp.htm)
- [Add Configuration and Promote Child Components in BOM (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Configuration_and_Promote_Child_Components_in_BOM_Example_VBNET.htm)
- [Add Configuration and Promote Child Components in BOM (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Configuration_and_Promote_Child_Components_in_BOM_Example_VB.htm)

## See Also

- `IModelDoc2.AddConfiguration3`
