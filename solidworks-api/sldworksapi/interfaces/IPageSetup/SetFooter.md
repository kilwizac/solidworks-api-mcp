---
type: method
interface: IPageSetup
member: SetFooter
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents]
---

# IPageSetup.SetFooter

Sets the entire page footer.

## Signature

```csharp
System.Boolean SetFooter(System.String Left, System.String Center, System.String Right)
```

## Parameters

- `Left` (System.String): Left-footer text
- `Center` (System.String): Center-footer text
- `Right` (System.String): Right-footer text

## Return Value

True if the footer is successfully changed, false if not

## Remarks

This method is equivalent to setting IPageSetup::LeftFooter, IPageSetup::CenterFooter, and IPageSetup::RightFooter.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IPageSetup.GetHeaderFooterString`
- `IPageSetup.SetHeader`
- `IPageSetup.FooterTextFormat`
- `IPageSetup.HeaderTextFormat`
- `IPageSetup.CenterHeader`
- `IPageSetup.LeftHeader`
- `IPageSetup.RightHeader`
