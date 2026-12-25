---
type: method
interface: ISldWorks
member: GetGtolFormatData
returns: void
docset: sldworksapi
deprecated: false
since_version: 2023 SP0
categories: [core, documents, ui]
---

# ISldWorks.GetGtolFormatData

Gets the Gtol format and XML schema versions supported by this version of SOLIDWORKS.

## Signature

```csharp
void GetGtolFormatData(out System.Int32 GtolFormat, out System.Int32 XmlSchemaversion)
```

## Parameters

- `GtolFormat` (System.Int32): Gtol format as defined by swGtolFormatType_e
- `XmlSchemaversion` (System.Int32): XML schema version as defined by swGtolFormatSchemaVersion_e

## Remarks

See Gtol Frame XML Schema.

## Availability

SOLIDWORKS 2023 FCS, Revision Number 31

## See Also

- `ISldWorks.GetGtolFrameXMLSchema`
