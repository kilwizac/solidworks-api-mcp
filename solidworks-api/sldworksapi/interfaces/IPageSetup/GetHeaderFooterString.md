---
type: method
interface: IPageSetup
member: GetHeaderFooterString
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents]
---

# IPageSetup.GetHeaderFooterString

Gets the specified standard string that can be used in headers and footers.

## Signature

```csharp
System.String GetHeaderFooterString(System.Int32 WhichOne)
```

## Parameters

- `WhichOne` (System.Int32): Type of string as defined in swStandardHeaderFooterPageSetupTexts_e

## Return Value

Standard header or footer text

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Print Drawing (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Print_Drawing_as_High_Quality_Example_CSharp.htm)
- [Print Drawing (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Print_Drawing_as_High_Quality_Example_VBNET.htm)
- [Print Drawing (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Print_Drawing_as_High_Quality_Example_VB.htm)

## See Also

- `IPageSetup.FooterTextFormat`
- `IPageSetup.HeaderTextFormat`
- `IPageSetup.SetFooter`
- `IPageSetup.SetHeader`
- `IPageSetup.CenterFooter`
- `IPageSetup.CenterHeader`
- `IPageSetup.LeftFooter`
- `IPageSetup.LeftHeader`
- `IPageSetup.RightFooter`
- `IPageSetup.RightHeader`
