---
type: property
interface: IModelDocExtension
member: UsePageSetup
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [core, ui]
readonly: false
---

# IModelDocExtension.UsePageSetup

Gets or sets whether this document uses its own page setup values, SOLIDWORKS Design application page setup values, or setup values on individual drawing sheets.

## Signature

```csharp
System.Int32 UsePageSetup {get; set;}
```

## Return Value

Page setup to use as defined in swPageSetupInUse_e

## Remarks

| To retrieve this page setup... | Use... |
|---|---|
| Application | IModelDocExtension::AppPageSetup |
| Document | IModelDoc2::PageSetup or IModelDoc2::IPageSetup |
| Sheet | ISheet::PageSetup or ISheet::IPageSetup |

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## Examples

- [Print Drawing (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Print_Drawing_as_High_Quality_Example_CSharp.htm)
- [Print Drawing (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Print_Drawing_as_High_Quality_Example_VBNET.htm)
- [Print Drawing (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Print_Drawing_as_High_Quality_Example_VB.htm)

## See Also

- `IPageSetup`
