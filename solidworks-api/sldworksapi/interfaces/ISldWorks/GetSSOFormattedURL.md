---
type: method
interface: ISldWorks
member: GetSSOFormattedURL
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [core, documents, ui]
---

# ISldWorks.GetSSOFormattedURL

Formats the specified URL for single sign-on.

## Signature

```csharp
System.String GetSSOFormattedURL(System.String TargetUrl)
```

## Parameters

- `TargetUrl` (System.String): URL to format

## Return Value

URL formatted for single sign-on

## Remarks

Use this method to log into SOLIDWORKS add-ins using the current SOLIDWORKS credentials.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0
