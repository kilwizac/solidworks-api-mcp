---
type: method
interface: IGtol
member: GetText
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [dimensions]
---

# IGtol.GetText

Gets the specified text part of this GTol.

## Signature

```csharp
System.String GetText(System.Int32 WhichText)
```

## Parameters

- `WhichText` (System.Int32): Text part to get as defined in swGTolTextParts_e

## Return Value

Text part

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## Examples

See Set Text in Datum Tags and GTols examples in IGTol.

## See Also

- `IGtol.SetText`
