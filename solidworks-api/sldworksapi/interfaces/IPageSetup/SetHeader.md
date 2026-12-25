---
type: method
interface: IPageSetup
member: SetHeader
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents]
---

# IPageSetup.SetHeader

Sets the entire page header.

## Signature

```csharp
System.Boolean SetHeader(System.String Left, System.String Center, System.String Right)
```

## Parameters

- `Left` (System.String): Left-header text
- `Center` (System.String): Center-header text
- `Right` (System.String): Right-header text

## Return Value

True if the header is successfully changed, false if not

## Remarks

This method is equivalent to setting IPageSetup:LeftHeader, IPageSetup::CenterHeader, and IPageSetup::RightHeader.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IPageSetup.GetHeaderFooterString`
- `IPageSetup.SetFooter`
- `IPageSetup.CenterFooter`
- `IPageSetup.FooterTextFormat`
- `IPageSetup.HeaderTextFormat`
- `IPageSetup.LeftFooter`
- `IPageSetup.RightFooter`
