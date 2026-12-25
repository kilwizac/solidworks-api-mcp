---
type: property
interface: IPageSetup
member: HeaderTextFormat
returns: TextFormat
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents]
readonly: true
---

# IPageSetup.HeaderTextFormat

Gets or sets the text format for the page header.

## Signature

```csharp
TextFormat HeaderTextFormat {get;}
```

## Return Value

Text format for header

## Remarks

The following line of code to change the font of the header text to Arial:

```
PageSetup.HeaderTextFormat.TypeFaceName = "Arial"
```

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IPageSetup.GetHeaderFooterString`
- `IPageSetup.SetFooter`
- `IPageSetup.SetHeader`
- `IPageSetup.CenterFooter`
- `IPageSetup.CenterHeader`
- `IPageSetup.FooterTextFormat`
- `IPageSetup.LeftFooter`
- `IPageSetup.LeftHeader`
- `IPageSetup.RightFooter`
- `IPageSetup.RightHeader`
