---
type: property
interface: IMessageBarDefinition
member: Severity
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [ui]
readonly: false
---

# IMessageBarDefinition.Severity

Gets or sets the severity level of this message bar.

## Signature

```csharp
System.Int32 Severity {get; set;}
```

## Return Value

Severity level as defined by swUserMessageBarSeverity_e

## Remarks

The default value of this property is swUserMessageBarSeverity_e.swUserMessageBarSeverity_Information.

## Availability

SOLIDWORKS 2022 FCS, Revision Number 30

## Examples

See the IMessageBarHandler examples.
