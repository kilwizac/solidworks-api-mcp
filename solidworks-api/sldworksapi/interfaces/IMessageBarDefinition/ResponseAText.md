---
type: property
interface: IMessageBarDefinition
member: ResponseAText
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [ui]
readonly: false
---

# IMessageBarDefinition.ResponseAText

Gets or sets the text displayed on the first button or command link of this message bar.

## Signature

```csharp
System.String ResponseAText {get; set;}
```

## Return Value

Text displayed on first user response control; default is an empty string

## Remarks

This property must be set to a non-empty string if IMessageBarDefinition::ResponseAType is not swUserMessageBarResponseType_e.swUserMessageBarResponseType_None.

## Availability

SOLIDWORKS 2022 FCS, Revision Number 30

## Examples

See the IMessageBarHandler examples.
