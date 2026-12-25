---
type: method
interface: IGtolFrame
member: SetSymbolXml
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2023 SP0
categories: [dimensions]
---

# IGtolFrame.SetSymbolXml

Sets the XML string for this Gtol frame.

## Signature

```csharp
System.Boolean SetSymbolXml(System.String Xmlstring)
```

## Parameters

- `Xmlstring` (System.String): XML string

## Return Value

True if XML string successfully set, false if not

## Remarks

This method is valid only for Gtols created in or converted to the SOLIDWORKS 2022 format.

See Gtol Frame XML Schema.

## Availability

SOLIDWORKS 2023 SP0 and later

## Examples

- [IGtolFrame](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IGtolFrame.html)

## See Also

- `ISldWorks.GetGtolFrameXMLSchema`
- `IGtolFrame.GetSymbolXml`
