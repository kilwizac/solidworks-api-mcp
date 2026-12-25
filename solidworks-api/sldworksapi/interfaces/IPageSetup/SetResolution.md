---
type: method
interface: IPageSetup
member: SetResolution
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [documents]
---

# IPageSetup.SetResolution

Sets the current printer resolution on documents and drawing sheets.

## Signature

```csharp
System.Boolean SetResolution(System.Boolean UseDefault, System.Int32 DPI)
```

## Parameters

- `UseDefault` (System.Boolean): True to use the default printer resolution, false to set the printer resolution
- `DPI` (System.Int32): Dots per inch

## Return Value

True if printer resolution is set, false if not

## Remarks

Specifying IPageSetup::SetResolution (false, 0) turns on the default resolution, which results in IPageSetup::GetUseDefaultResolution returning True.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IPageSetup.GetResolution`
