---
type: property
interface: IPageSetup
member: FooterTextFormat
returns: TextFormat
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents]
readonly: true
---

# IPageSetup.FooterTextFormat

Gets or sets the text format for the page footer.

## Signature

```csharp
TextFormat FooterTextFormat {get;}
```

## Return Value

Text format for footer

## Remarks

The following line of code changes the font of the footer text to Arial:

```
PageSetup.FooterTextFormat.TypeFaceName = "Arial"
```

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IPageSetup.GetHeaderFooterString`
- `IPageSetup.SetFooter`
- `IPageSetup.SetHeader`
- `IPageSetup.CenterFooter`
- `IPageSetup.CenterHeader`
- `IPageSetup.HeaderTextFormat`
- `IPageSetup.LeftFooter`
- `IPageSetup.LeftHeader`
- `IPageSetup.RightFooter`
- `IPageSetup.RightHeader`
